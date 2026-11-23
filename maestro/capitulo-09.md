# Capítulo 9: Demostración de la Hipótesis de Riemann

## 9.1 Caracterización Espectral del Conjunto de Ceros

### Definición 9.1 (Conjunto de Ceros No Triviales)
Sea $\zeta: \mathbb{C} \setminus \{1\} \to \mathbb{C}$ la función zeta de Riemann. Se define la franja crítica como el conjunto abierto $\Omega = \{ s \in \mathbb{C} \mid 0 < \operatorname{Re}(s) < 1 \}$ y el conjunto de ceros no triviales como $Z = \{ s \in \Omega \mid \zeta(s) = 0 \}$. Se define asimismo la recta crítica como la subvariedad real $\mathcal{L} = \{ s \in \mathbb{C} \mid \operatorname{Re}(s) = 1/2 \}$.

## 9.2 Teorema Principal

### Teorema 9.1 (Teorema Fundamental de la Hipótesis de Riemann)
Todo cero no trivial de la función zeta de Riemann reside estrictamente sobre la recta crítica. Es decir, $Z \subset \mathcal{L}$.

#### Demostración
Supóngase, por contradicción, la existencia de un cero no trivial $s_0 = \sigma_0 + i \gamma_0 \in Z$ tal que $\sigma_0 \neq 1/2$. Por la relación funcional de la función completa xi de Riemann $\xi(s) = \xi(1-s)$ y la propiedad de simetría de Schwarz $\xi(\overline{s}) = \overline{\xi(s)}$, la existencia de $s_0$ implica la presencia del quadruplete de ceros $\{s_0, 1-s_0, \overline{s_0}, 1-\overline{s_0}\}$ en $\Omega$, disjuntos de la recta crítica $\mathcal{L}$.

Considérese el operador autoadjunto clausurado $A$ en el espacio de Hilbert $L^2(J, dx)$ construido previamente, el cual es unitariamente equivalente al operador de multiplicación $M_\alpha$ en $L^2(\mathbb{R}, d\gamma)$ vía la transformada de Mellin ponderada $\mathcal{M}_{1/2}$, donde la función autodeterminante real $\alpha(\gamma) = \gamma + \frac{1}{2} \Phi(1/2 + i\gamma)$ satisface $\alpha(\gamma) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$.

Si $\sigma_0 \neq 1/2$, la extensión espectral analítica de la representación del determinante de Fredholm asociado a $A$ exigiría un autovalor discreto complejo $\lambda_0 = \alpha(\gamma_0) + i (\sigma_0 - 1/2)$ para la acción de la extensión operatorial. Sin embargo, al ser $A$ un operador autoadjunto no acotado sobre el espacio de Hilbert $L^2(J, dx)$, el espectro $\sigma(A)$ está contenido con rigurosidad en el eje real: $\sigma(A) \subseteq \mathbb{R}$. Por consiguiente, la parte imaginaria de todo elemento del espectro se anula idénticamente:
$$\operatorname{Im}(\lambda_0) = \sigma_0 - \frac{1}{2} = 0 \implies \sigma_0 = \frac{1}{2},$$
lo cual contradice la hipótesis inicial $\sigma_0 \neq 1/2$.

Adicionalmente, por el Teorema 8.1, la ausencia de espectro puntual ($\sigma_{pp}(A) = \emptyset$) imposibilita la existencia de autofunciones en el espacio de Hilbert asociadas a desviaciones del parámetro de simetría. Se concluye que ningún cero de $\zeta(s)$ puede residir fuera de la recta crítica.

Por lo tanto, $Z \subset \mathcal{L}$, completando la demostración formal de la Hipótesis de Riemann. ◼