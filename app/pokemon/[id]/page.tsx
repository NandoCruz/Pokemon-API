import styles from './pokemon.module.css';
import Image from 'next/image';

type PokemonParam = {
    params: Promise<{
        id: string;
    }>
}

type PokemonDetails = {
    id: number;
    name: string;
    abilities: string;
    baseExperience: number;
    height: number;
    sprite: string;
    type: string;
}

async function fetchPokemon(id: string): Promise<PokemonDetails> {
    const result = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    if (!result.ok) {
        throw new Error(`Failed to fetch Pokemon with id ${id}`);
    }

    const jsonResult = await result.json();
    
    return ({
        id: jsonResult.id,
        name: jsonResult.name,
        abilities: jsonResult.abilities[0]?.ability.name || 'N/A',
        baseExperience: jsonResult.base_experience,
        height: jsonResult.height,
        sprite: jsonResult.sprites.other.dream_world.front_default || jsonResult.sprites.front_default,
        type: jsonResult.types[0]?.type.name || 'N/A'
    });
}

export default async function PokemonPage({ params }: PokemonParam) {

    const { id } = await params;

    const pokemon = await fetchPokemon(id);

    return (
        <div className={styles.container}>
            <h1>Pokemon</h1>
            <section className={styles.pokemonContainer}>{pokemon && (
                <>
                    <h2 className={styles.pokemonName}>{pokemon.name}</h2>
                    <div className={styles.pokemonDetails}>
                        <section className={styles.pokemonSection}>
                            <p className={styles.pokemonData}>Abilities: { pokemon.abilities }</p>
                            <p className={styles.pokemonData}>Base Experience: { pokemon.baseExperience }</p>
                            <p className={styles.pokemonData}>Height: { pokemon.height }</p>
                            <p className={styles.pokemonData}>Type: { pokemon.type }</p>
                        </section>
                        {pokemon.sprite && (
                            <Image 
                                src={pokemon.sprite} 
                                alt={`${pokemon.name} sprite`} 
                                width={250} 
                                height={250}
                                className={styles.pokemonImage}
                                priority
                            />
                        )}
                    </div>
                </>
            )}
            </section>
        </div>
    );
}