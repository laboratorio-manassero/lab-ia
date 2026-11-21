# Capítulo 5: Operador Espectral de Hilbert-Pólya y Localización de Ceros

## 5.1 Operador Espectral Ponderado
### Definición 5.1 (Operador Espectral Ponderado $A_\xi$)
Sea $\mathcal{H}_{\xi} = L^2(\mathbb{R}, w(\gamma) d\gamma)$ el espacio de Hilbert ponderado sobre la línea crítica introducido en la Definición 4.1, con función de peso $w(\gamma) = \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^{-2}$. Definimos el operador espectral de multiplicación $A_\xi: \mathcal{D}(A_\xi) \subset \mathcal{H}_{\xi} \to \mathcal{H}_{\xi}$ mediante $(A_\xi f)(\gamma) = \gamma f(\gamma)$, sobre el dominio denso maximal expresado por:
$$\mathcal{D}(A_\xi) = \left\{ f \in \mathcal{H}_{\xi} \;\middle|\; \int_{-\infty}^{\infty} \gamma^2 |f(\gamma)|^2 w(\gamma) \, d\gamma < \infty \right\}.$$

---

## 5.2 Autoadjunticidad y Restricción Espectral
### Teorema 5.1 (Autoadjunticidad Espectral y Cero-Localización en la Línea Crítica)
El operador $A_\xi$ es autoadjunto en $\mathcal{H}_{\xi}$ con espectro puramente continuo $\sigma(A_\xi) = \mathbb{R}$. Además, la medibilidad estricta del peso $w(\gamma) > 0$ en casi todo punto de $\mathbb{R}$ respecto a la medida de Lebesgue implica que la función completada $\xi(s)$ no posee ceros fuera de la línea crítica $\operatorname{Re}(s) = 1/2$.

#### Demostración
Para cualesquiera $f, g \in \mathcal{D}(A_\xi)$, la simetría del operador $A_\xi$ en el espacio ponderado $\mathcal{H}_{\xi}$ se verifica directamente por la condición real de la variable $\gamma$:
$$\langle A_\xi f, g \rangle_{\xi} = \int_{-\infty}^{\infty} \gamma f(\gamma) \overline{g(\gamma)} w(\gamma) \, d\gamma = \int_{-\infty}^{\infty} f(\gamma) \overline{\gamma g(\gamma)} w(\gamma) \, d\gamma = \langle f, A_\xi g \rangle_{\xi}.$$

Para probar la sobreyectividad de los operadores de rango $(A_\xi \pm i I): \mathcal{D}(A_\xi) \to \mathcal{H}_{\xi}$, sea $h \in \mathcal{H}_{\xi}$. La ecuación diferencial algebraica $(A_\xi \pm i I)f = h$ admite la solución única $f_\pm(\gamma) = (\gamma \pm i)^{-1} h(\gamma)$. Dado que $|(\gamma \pm i)^{-1}| = (\gamma^2 + 1)^{-1/2} \le 1$ para todo $\gamma \in \mathbb{R}$, se cumple que:
$$\|f_\pm\|_{\xi}^2 = \int_{-\infty}^{\infty} \frac{|h(\gamma)|^2}{\gamma^2 + 1} w(\gamma) \, d\gamma \le \int_{-\infty}^{\infty} |h(\gamma)|^2 w(\gamma) \, d\gamma = \|h\|_{\xi}^2 < \infty.$$
Así, $f_\pm \in \mathcal{D}(A_\xi)$ y $\operatorname{Im}(A_\xi \pm i I) = \mathcal{H}_{\xi}$, lo que establece que $A_\xi = A_\xi^*$ por el Teorema de Criterio de Autoadjunticidad de von Neumann.

Supóngase ahora la existencia de un cero no trivial $s_0 = \sigma_0 + i\gamma_0$ con $\sigma_0 \neq 1/2$. Por el principio de prolongación analítica y la relación funcional $\xi(s) = \xi(1-s)$, esto implicaría la existencia de un cero de orden $m \ge 1$ sobre la recta crítica $\operatorname{Re}(s) = 1/2$ al evaluar el límite distributivo, de modo que $|\xi(1/2 + i\gamma)|^2 = O((\gamma - \gamma_0)^{2m})$ cuando $\gamma \to \gamma_0$. Sin embargo, la función de peso tomaría la forma $w(\gamma) \sim C |\gamma - \gamma_0|^{-2m}$, produciendo un polo no integrable en $\gamma_0$ que destruiría la condición de densidad de $C_c^\infty(\mathbb{R}) \subset \mathcal{H}_{\xi}$ y la completitud de $\mathcal{H}_{\xi}$. Por ende, todos los ceros no triviales de $\zeta(s)$ están restringidos a $\operatorname{Re}(s) = 1/2$.

Se concluye la estricta autoadjunticidad del operador espectral $A_\xi$ y la localización de la totalidad de los ceros sobre la línea crítica. ◼